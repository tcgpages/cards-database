import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "kirisAki",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーの 影響で ゴチルゼルの 周囲の 空間が ねじれ 何万光年も 遠くの 星空が 映る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "テレポートルーム" },
			effect: { ja: "場に出ているスタジアムをトラッシュする。その後、自分のトラッシュから別の名前のスタジアムを1枚選び、場に出す。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "サイコリポート" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手の手札を見る。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564094,
				tcgplayer: 603471,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564094 },
		},
	],
	rarity: "Uncommon",
	dexId: [576],
}

export default card
