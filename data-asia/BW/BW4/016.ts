import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "ヤドン" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "動きは ノロいが しっぽを 使う 釣りが 得意。 鈍感なので しっぽを かまれても 痛くない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "おおあくび" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンと相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "あてずっぽう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569249,
				tcgplayer: 601417,
			},
		},
	],
	rarity: "Common",
	dexId: [79],
}

export default card
