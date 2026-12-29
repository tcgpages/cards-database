import { Card } from "../../../interfaces"
import Set from "../BKR"

const card: Card = {
	set: Set,
	name: { ja: "メラルバ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "火山の ふもとに 生息する。 ５本の ツノから 炎を 出して 襲ってきた 敵を 撃退する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほのおでこがす" },
			damage: 10,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604688,
				cardmarket: 569385,
			},
		},
	],
	rarity: "None",
	dexId: [636],
}

export default card
