import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ピクシー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "めったに すがたを あらわさない。まんげつに さそわれて ひとけのない みずうみで あそぶと いわれている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピッピ" },
	level: 37,

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "30×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×30ダメージ。" },
		},
		{
			name: { ja: "ゆびをふる" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のワザを1つ選び、そのワザのダメージや効果を、このワザのものとして使う。（自分のエネルギーに関係する効果にしたがえないなら、このワザは失敗。）" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [36],
}

export default card
