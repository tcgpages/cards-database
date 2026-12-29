import { Card } from "../../../interfaces"
import Set from "../DPt4-Sgf"

const card: Card = {
	set: Set,
	name: { ja: "ペリッパー" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "くちのなかに ちいさなポケモンや タマゴをいれて あんぜんな ばしょに とどけてくれる そらの はこびや。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャモメ" },
	level: 49,

	attacks: [
		{
			name: { ja: "ウォーターボール" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "自分の水エネルギー×10ダメージを追加。" },
		},
		{
			name: { ja: "つばさでうつ" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675991 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675991,
				tcgplayer: 609395,
			},
		},
	],
	rarity: "None",
	dexId: [279],
}

export default card
