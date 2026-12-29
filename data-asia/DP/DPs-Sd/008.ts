import { Card } from "../../../interfaces"
import Set from "../DPs-Sd"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",
	level: 29,

	attacks: [
		{
			name: { ja: "とりにいく" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の「トレーナーのカード」を1枚、相手プレイヤーに見せてから、手札に加える。その後、山札を切る。" },
		},
		{
			name: { ja: "れんぞくぎり" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げる。オモテが1回なら、10ダメージを追加。オモテが2回なら、20ダメージを追加。すべてオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 690539 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690539,
				tcgplayer: 609076,
			},
		},
	],
	rarity: "None",
	dexId: [83],
}

export default card
