# frozen_string_literal: true

require_relative 'map_range'

class Map
  REGEX_CATEGORIES = /(?<source>\w+)-to-(?<destination>\w+)/
  REGEX_RANGES = /(?<destination>\d+) (?<source>\d+) (?<length>\d+)/

  def self.from_config(config)
    categories = REGEX_CATEGORIES.match(config)
    Map.new(categories[:source], categories[:destination]).tap do |map|
      config.scan(REGEX_RANGES).each do |options|
        map.add_range(MapRange.new(*options.map(&:to_i)))
      end
    end
  end

  attr_reader :source, :destination

  def initialize(source, destination, ranges = [])
    @source = source
    @destination = destination
    @ranges = ranges
  end

  def name
    "#{@source}-to-#{@destination}"
  end

  def add_range(range)
    @ranges << range
  end

  def resolve(id)
    @ranges.each do |range|
      next unless range.source.include?(id)

      return range.destination.begin + (id - range.source.begin)
    end

    id
  end
end
