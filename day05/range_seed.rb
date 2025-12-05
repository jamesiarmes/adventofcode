# frozen_string_literal: true

class RangeSeed
  def self.from_config(config)
    start, length = config.split.map(&:to_i)
    RangeSeed.new(start, length)
  end

  attr_reader :start, :length

  def initialize(start, length)
    @start = start
    @length = length
    @categories = {}
  end

  def range
    @range ||= (@start..(@start + @length))
  end

  def find_category(category, maps)
    return @categories[category] unless @categories[category].nil?
    @categories[category] = {}

    range.each do |id|
      @categories[category][id] = resolve_category('seed', category, maps, id)
    end

    @categories[category]
  end

  private

  def resolve_category(source, destination, maps, id)
    raise RuntimeError, "No path found from #{source} to #{destination}" unless maps[source]

    result = maps[source].resolve(id)
    return result if maps[source].destination == destination

    resolve_category(maps[source].destination, destination, maps, result)
  end
end
