import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "ひざしが つよくなると はなひらく。つぼみの ときに たえしのんだ うっぷんを いっきに はらすのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },
	level: 26,

	attacks: [
		{
			name: { ja: "なやみのタネ" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "コインを1回投げオモテなら、相手をこんらんにする。" },
		},
		{
			name: { ja: "マジカルリーフ" },
			damage: "20+",
			cost: ["Grass", "Grass"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加し、自分のダメージカウンターを3個とる。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Uncommon",
	dexId: [421],
}

export default card
