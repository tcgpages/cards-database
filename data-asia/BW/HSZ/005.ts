import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "体内で 無限の エネルギーを 作り出す。 触れた 相手に エネルギーを 分け与える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を1枚引く。" },
		},
		{
			name: { ja: "れんぞくファイヤー" },
			damage: "30×",
			cost: ["Fire", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568892 },
		},
	],
	rarity: "None",
	dexId: [494],
}

export default card
