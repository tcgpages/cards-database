import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "クレッフィ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "気に入った カギは 絶対に 手放さないので 防犯のために 金庫の カギを 持たせるのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ワンダーロック" },
			effect: {
				ja: "この特性は、このポケモンがベンチにいるなら、自分の番に1回使える。このポケモンについているすべてのカードをトラッシュし、このポケモンを「ポケモンのどうぐ」として自分のポケモンにつける。このカードをつけているポケモンは、相手のM進化ポケモンからワザのダメージを受けない。ポケモンについているこのカードは、相手の番の終わりにトラッシュする。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ようせいのかぜ" },
			damage: 30,
			cost: ["Fairy", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562658,
				tcgplayer: 603228,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 562658,
				tcgplayer: 603228,
			},
		},
	],
	rarity: "Common",
	dexId: [707],
}

export default card
