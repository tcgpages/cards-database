import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ミミッキュex" },
	illustrator: "PLANETA Igarashi",
	category: "Pokemon",
	hp: 190,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "いたずらなて" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン2匹に、それぞれダメカンを3個のせる。" },
		},
		{
			name: { ja: "ゴーストトリップ" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801297,
				tcgplayer: 630208,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [778],
}

export default card
