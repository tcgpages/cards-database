import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ヒドイデ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "頭に ある 毒トゲで 獲物を ズブリ。 弱ったところを １０本の 触手で 捕らえ 止めを 刺す。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どくばり" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598133,
				cardmarket: 468649,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [747],
}

export default card
