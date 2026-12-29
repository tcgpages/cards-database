import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "鋼の ツノが 変形して できた 大きな アゴで 相手に がぶりと 噛みつくのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちをさがす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "かみくだく" },
			damage: 40,
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482029,
				tcgplayer: 594974,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [303],
}

export default card
