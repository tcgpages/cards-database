import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ミルホッグ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "体の 模様を 光らせて 敵を 威嚇する。 くらやみでも まわりを 見通す 目を 持つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミネズミ" },

	attacks: [
		{
			name: { ja: "あやしいひかり" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "ひっさつまえば" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569975,
				tcgplayer: 600895,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569975,
				tcgplayer: 600895,
			},
		},
	],
	rarity: "Common",
	dexId: [505],
}

export default card
