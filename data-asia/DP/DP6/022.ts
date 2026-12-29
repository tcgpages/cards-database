import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "ユキノオー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ユキカブリ" },
	level: 42,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "スノーヴェール" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、自分のポケモン全員が受ける、相手のワザのダメージは、すべて「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゆきあそび" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンのうち、草または水タイプ以外のポケモン全員にも、それぞれ20ダメージ。" },
		},
		{
			name: { ja: "ひょうてんか" },
			damage: 60,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "この番に、自分が「ユキカブリ」から進化していたなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+30" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690581,
				tcgplayer: 608108,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690581,
				tcgplayer: 608108,
			},
		},
	],
	rarity: "Rare",
	dexId: [460],
}

export default card
