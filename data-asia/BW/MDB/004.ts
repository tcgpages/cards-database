import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "エンブオー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],

	description: { ja: "アゴの 炎で こぶしを 燃やして 炎の パンチを 繰り出す。 とても 仲間思いの ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "チャオブー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "れっからんぶ" },
			effect: { ja: "自分の手札から炎エネルギーを1枚選び、自分のポケモンにつける。この特性は、自分の番に何回でも使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "ヒートスタンプ" },
			damage: 80,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604795,
				cardmarket: 568199,
			},
		},
	],
	rarity: "None",
	dexId: [500],
}

export default card
