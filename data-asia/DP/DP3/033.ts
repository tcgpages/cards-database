import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "パルシェン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "カラを しっかりと とじて みを まもりながら トゲを とばして てきを げきたいする せんぽう。" },
	stage: "Stage1",
	evolveFrom: { ja: "シェルダー" },
	level: 40,

	attacks: [
		{
			name: { ja: "からにこもる" },
			cost: [],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージを受けない。" },
		},
		{
			name: { ja: "とげミサイル" },
			cost: ["Water", "Colorless"],
			effect: {
				ja: "コインを4回投げ、オモテの数ぶん、相手の場のポケモンを選ぶ（同じポケモンを2回以上選んでもよい）。その後、選んだポケモン全員に、それが選ばれた回数×20ダメージ。",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698801,
				tcgplayer: 605900,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698801,
				tcgplayer: 605900,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [91],
}

export default card
