import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "モンジャラ" },
	illustrator: "Hideaki Hakozaki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "えいようほきゅう" },
			cost: ["Grass"],
			effect: { ja: "自分の山札の草エネルギーを1枚、自分のポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "どくのこな" },
			damage: 30,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668937,
				tcgplayer: 608622,
			},
		},
	],
	rarity: "Common",
	dexId: [114],
}

export default card
