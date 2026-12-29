import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ホエルオー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 200,
	types: ["Water"],

	description: { ja: "いちばん おおきい ポケモン。 いきつぎせずに ３０００メートルの ふかさまで もぐることが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホエルコ" },
	level: 43,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ねむりのこどう" },
			effect: { ja: "ポケモンチェックのとき、このポケモンがねむりから回復しなかったなら、このポケモンのダメージカウンターを1個とる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふかくしずむ" },
			damage: 60,
			cost: ["Water", "Water", "Water", "Colorless"],
			effect: { ja: "自分にダメージカウンターがのっているなら、自分をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698681,
				tcgplayer: 606809,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698681,
				tcgplayer: 606809,
			},
		},
	],
	rarity: "Rare",
	dexId: [321],
}

export default card
