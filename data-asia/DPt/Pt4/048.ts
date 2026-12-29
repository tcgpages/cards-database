import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ゴローニャ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],
	stage: "Stage2",
	evolveFrom: { ja: "ゴローン" },
	level: 56,

	attacks: [
		{
			name: { ja: "つきたおし" },
			damage: 50,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "タンブルダウン" },
			damage: "30×",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の手札の闘エネルギーを好きなだけトラッシュし、トラッシュしたエネルギーの枚数×30ダメージ。" },
		},
		{
			name: { ja: "がんせきおとし" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+30" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676181,
				tcgplayer: 607681,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676181 },
		},
	],
	rarity: "Rare",
	dexId: [76],
}

export default card
