import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "シビシラス" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "群れで 行動する ポケモン。 電気を 作る 器官を 持ち ピンチになると 発電する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "チャージビーム" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のトラッシュからエネルギーを1枚選び、このポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569263,
				tcgplayer: 601425,
			},
		},
	],
	rarity: "Common",
	dexId: [602],
}

export default card
