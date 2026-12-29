import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "みんなの おかげで 20周年を 迎えられたよ！ これからも ずっと よろしくね。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おいわいパーティ！" },
			cost: ["Colorless"],
			effect: { ja: "おたがい、はくしゅをしよう！ その後、おたがいのプレイヤーは、それぞれ山札を1枚引く。" },
		},
		{
			name: { ja: "100まんボルト" },
			damage: 120,
			cost: ["Lightning", "Lightning", "Lightning", "Lightning"],
			effect: { ja: "このポケモンについているエネルギーをすべてトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602183,
				cardmarket: 554103,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
