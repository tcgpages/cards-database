import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "オクタン" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "頑丈な 石頭。 吸盤つきの 脚を 絡ませ ひたすらに 頭で 打ちすえる。" },
	stage: "Stage1",
	evolveFrom: { ja: "テッポウオ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "アビスハンド" },
			effect: { ja: "自分の手札が5枚になるように、山札を引く。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "だきつく" },
			damage: 40,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563331,
				tcgplayer: 604031,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563331 },
		},
	],
	rarity: "Rare",
	dexId: [224],
}

export default card
