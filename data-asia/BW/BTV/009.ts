import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "ビクティニ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "体内で 無限の エネルギーを 作り出す。 触れた 相手に エネルギーを 分け与える。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "Vブラスト" },
			damage: 120,
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 604664 },
		},
	],
	rarity: "None",
	dexId: [494],
}

export default card
