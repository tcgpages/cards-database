import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ビークイン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "どうたいが こどもたちの すあなに なっている。ミツハニーの あつめた ミツで こどもたちを そだてる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミツハニー" },
	level: 40,

	attacks: [
		{
			name: { ja: "リーフハニー" },
			cost: ["Grass"],
			effect: { ja: "自分の草エネルギーを1個トラッシュし、自分のベンチの草ポケモン1匹から、ダメージカウンターをすべてとる。" },
		},
		{
			name: { ja: "こうげきしれい" },
			damage: "10×",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場の草ポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [416],
}

export default card
