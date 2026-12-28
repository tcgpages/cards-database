import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "サザンドラEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ドラゴンロード" },
			effect: { ja: "この特性は、場にスタジアムが出ているなら、はたらく。このポケモンがいるかぎり、自分の竜ポケモン全員のにげるために必要なエネルギーは、それぞれ2個ぶん少なくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひきさく" },
			damage: 80,
			cost: ["Psychic", "Darkness", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563659,
				tcgplayer: 603838,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563659,
				tcgplayer: 603838,
			},
		},
	],
	rarity: "Double rare",
	dexId: [635],
}

export default card
