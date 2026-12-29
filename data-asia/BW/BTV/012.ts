import { Card } from "../../../interfaces"
import Set from "../BTV"

const card: Card = {
	set: Set,
	name: { ja: "リグレー" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーを 操る。 サイコパワーで 相手の 脳みそを 絞めつけて 頭痛を 起こさせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "コンタクト" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札からたねポケモンを2枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 604667 },
		},
	],
	rarity: "None",
	dexId: [605],
}

export default card
