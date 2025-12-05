# frozen_string_literal: true

class SingleSeed
  attr_reader :id

  def initialize(id)
    @id = id
  end

  def find_category(category, maps)
    resolve_category('seed', category, maps, @id)
  end

  private

  def resolve_category(source, destination, maps, id)
    raise RuntimeError, "No path found from #{source} to #{destination}" unless maps[source]

    result = maps[source].resolve(id)
    return result if maps[source].destination == destination

    resolve_category(maps[source].destination, destination, maps, result)
  end
end
