import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "相手を 化かす ことで 群れの 安全を 守ってきた ポケモン。 仲間同士の 結束が 固い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "なりかわる" },
			effect: { ja: "このポケモンを自分のバトルポケモンと入れ替える。この特性は、このポケモンがベンチにいるなら、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "マインドジャック" },
			damage: "10+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563354,
				tcgplayer: 604057,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563354 },
		},
	],
	rarity: "Rare",
	dexId: [571],
}

export default card
