import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "グレッグル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "毒袋を ふくらませて 鳴らし 辺りに 不気味な 音を 響かせ 相手が ひるむと どくづきをする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくまし" },
			cost: ["Colorless"],
			effect: { ja: "このワザを受けたポケモンがどくなら、ポケモンチェックのとき、そのどくでのせるダメカンの数が3個多くなる。（この効果は重なる。）" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562648,
				tcgplayer: 603215,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562648 },
		},
	],
	rarity: "Common",
	dexId: [453],
}

export default card
