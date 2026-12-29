import { Card } from "../../../interfaces"
import Set from "../SMH"

const card: Card = {
	set: Set,
	name: { ja: "キテルグマ" },
	illustrator: "Saya Tsuruta",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],

	description: { ja: "圧倒的な 筋力を 持つ 非常に 危険な ポケモン。 生息地は 基本 立ち入り禁止。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヌイコグマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "もふもふ" },
			effect: { ja: "このポケモンが、相手のポケモン（炎ポケモンをのぞく）から受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ふりおろす" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが進化ポケモンなら、60ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564941,
				tcgplayer: 599279,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [760],
}

export default card
