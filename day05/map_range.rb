# frozen_string_literal: true

class MapRange
  def initialize(destination_start, source_start, length)
    @destination_start = destination_start
    @source_start = source_start
    @length = length
  end

  def source
    @source ||= (@source_start..(@source_start + @length))
  end

  def destination
    @destination ||= (@destination_start..(@destination_start + @length))
  end
end
