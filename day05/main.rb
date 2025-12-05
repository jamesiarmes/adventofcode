# frozen_string_literal: true

require_relative 'map'
require_relative 'range_seed'
require_relative 'single_seed'

INPUT_PATH = File.expand_path('test-input.txt', __dir__)
# INPUT_PATH = File.expand_path('input.txt', __dir__)
DESTINATION_CATEGORY = 'location'

seeds = {}
seeds[:single] = File.open(INPUT_PATH, &:readline).scan(/\d+/).map do |id|
   SingleSeed.new(id.to_i)
end
seeds[:range] = File.open(INPUT_PATH, &:readline).scan(/\d+ \d+/).map do |match|
  RangeSeed.from_config(match)
end

maps = {}
input = File.read(INPUT_PATH)
input.scan(/\w+-to-\w+ map:[\s\d]+/).each do |config|
  map = Map.from_config(config)
  maps[map.source] = map
end

# locations = seeds[:single].map do |seed|
#   result = seed.find_category(DESTINATION_CATEGORY, maps)
#   puts "Seed #{seed.id} = #{DESTINATION_CATEGORY.capitalize} #{result}\n"
#   result
# end

locations = seeds[:range].map do |seed|
  result = seed.find_category(DESTINATION_CATEGORY, maps)
  pp(result)
  # puts "Seed #{seed.id} = #{DESTINATION_CATEGORY.capitalize} #{result}\n"
  # result
end

# puts "Lowest location number: #{locations.min}\n"
