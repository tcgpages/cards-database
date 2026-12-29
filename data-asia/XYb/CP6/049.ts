import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ミュウツー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "研究の ために 遺伝子を どんどん 組み替えていった 結果 狂暴な ポケモンに なった。" },
	stage: "Basic",
	level: 53,

	attacks: [
		{
			name: { ja: "サイコキネシス" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージを追加。" },
		},
		{
			name: { ja: "バリアー" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "次の相手の番、このポケモンはワザのダメージや効果を受けない。前の自分の番に、自分のポケモンが「バリアー」を使っていたなら、このワザは使えない。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562505,
				tcgplayer: 606127,
			},
		},
	],
	rarity: "Rare",
	dexId: [150],
}

export default card
