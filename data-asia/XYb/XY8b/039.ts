import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "マンムー" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 160,
	types: ["Fighting"],

	description: { ja: "氷で できた 立派な キバ。 氷河期が 終わり 暖かく なったため 数が 減ってしまった。" },
	stage: "Stage2",
	evolveFrom: { ja: "イノムー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "あついしぼう" },
			effect: { ja: "このポケモンが、相手の炎または水ポケモンから受けるワザのダメージは、「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "げんせいのとどろき" },
			damage: "80+",
			cost: ["Fighting", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "場に自分のスタジアムが出ているなら、40ダメージを追加。相手のスタジアムが出ているなら、このポケモンのHPを「40」回復する。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563422,
				tcgplayer: 604091,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563422 },
		},
	],
	rarity: "Rare",
	dexId: [473],
}

export default card
