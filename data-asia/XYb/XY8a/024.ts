import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ゲンガー" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "夜中 人の 影に 潜りこみ 少しずつ 体温を 奪う。 ねらわれると 寒気が 止まらない。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴースト" },

	attacks: [
		{
			name: { ja: "ふきつなきり" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをどくにする。相手のベンチポケモン全員に、ダメカンをそれぞれ1個ずつのせる。" },
		},
		{
			name: { ja: "クリープショー" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンにダメカンが3個以上のっているなら、そのポケモンをきぜつさせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563342,
				tcgplayer: 604012,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563342 },
		},
	],
	rarity: "Rare",
	dexId: [94],
}

export default card
