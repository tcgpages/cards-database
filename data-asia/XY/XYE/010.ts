import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "トゲキッスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 170,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ちからのかぜ" },
			damage: 20,
			cost: ["Fairy"],
			effect: { ja: "のぞむなら、自分の手札からエネルギーを1枚選び、自分のベンチポケモンにつけてよい。" },
		},
		{
			name: { ja: "ハリケーンウイング" },
			damage: "50×",
			cost: ["Fairy", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563459,
				tcgplayer: 605287,
			},
		},
	],
	rarity: "None",
	dexId: [468],
}

export default card
