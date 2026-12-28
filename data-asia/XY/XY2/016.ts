import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ハリーセン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "全身の 毒針を 飛ばすため １０リットルの 水を 一気に 飲みこみ 体を ふくらませる。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はんげきばり" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "どくばり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564319,
				tcgplayer: 603393,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564319 },
		},
	],
	rarity: "Common",
	dexId: [211],
}

export default card
