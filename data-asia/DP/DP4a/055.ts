import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ラティオス" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "たかい ちのうを もつ ポケモン。 うでを おりたたんで とべば ジェットきを おいこす スピードだ。" },
	stage: "Basic",
	level: 47,

	attacks: [
		{
			name: { ja: "エネドロー" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札の基本エネルギーを1枚、自分につける。その後、山札を切る。" },
		},
		{
			name: { ja: "ラスターパージ" },
			damage: 120,
			cost: ["Grass", "Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーを3個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698715,
				tcgplayer: 606770,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698715,
				tcgplayer: 606770,
			},
		},
	],
	rarity: "Rare",
	dexId: [381],
}

export default card
