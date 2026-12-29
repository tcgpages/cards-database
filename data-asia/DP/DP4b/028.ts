import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "グレイシアLV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "グレイシア" },
	level: "X",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "いてつくいぶき" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手のポケモン全員は、ポケパワーを使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ゆきなだれ" },
			damage: 70,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+30" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698618 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698618 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [471],
}

export default card
