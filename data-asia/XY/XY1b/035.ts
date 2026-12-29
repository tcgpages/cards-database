import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "マーイーカ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "発光体の 点滅を 見つめた 相手は 目が くらみ 戦う 気持ちが なくなってしまうのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "さかさましんか" },
			effect: {
				ja: "この特性は、このポケモンがこんらんなら、自分の番に1回使える。このポケモンから進化するカードを、自分の山札から1枚選び、このポケモンにのせて進化させる。そして山札を切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "へんなねんぱ" },
			cost: ["Darkness"],
			effect: { ja: "おたがいのバトルポケモンを、それぞれこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564462,
				tcgplayer: 603172,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564462,
				tcgplayer: 603172,
			},
		},
	],
	rarity: "Common",
	dexId: [686],
}

export default card
