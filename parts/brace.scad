module brace(length = 24, width = 8, depth = 4) {
  difference() {
    cube([length, width, depth], center = true);
    translate([0, 0, -1]) cube([length - 8, width - 3, depth + 2], center = true);
  }
}
