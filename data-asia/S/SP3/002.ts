import { Card } from "../../../interfaces"
import Set from "../SP3"

const card: Card = {
	set: Set,
	name: { ja: "こくばバドレックスV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "やみをまとう" },
			cost: ["Psychic"],
			effect: { ja: "自分のトラッシュから超エネルギーを1枚選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ホロウバインド" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 557963,
				tcgplayer: 593956,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [898],
}

export default card
