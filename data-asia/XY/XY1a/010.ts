import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴーゴート" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Grass"],

	description: { ja: "ツノを 握る わずかな 違いから トレーナーの 気持ちを 読み取るので 一体となって 走れるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "メェークル" },

	attacks: [
		{
			name: { ja: "みちびく" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からサポートを2枚まで選び、相手に見せてから、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "とつげきとっしん" },
			damage: "70+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、20ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564500,
				tcgplayer: 603088,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564500,
				tcgplayer: 603088,
			},
		},
	],
	rarity: "Rare",
	dexId: [673],
}

export default card
