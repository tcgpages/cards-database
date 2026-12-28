import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "ヤドラン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "もともと かんかくが にぶかったが シェルダーの どくそが しみこみ いたさを かんじなくなった。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤドン" },

	attacks: [
		{
			name: { ja: "まんぷくリフレッシュ" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復し、特殊状態をすべて回復する。" },
		},
		{
			name: { ja: "びっくりトリップ" },
			damage: 50,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。ウラなら、このポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 608568,
				cardmarket: 566107,
			},
		},
	],
	rarity: "Promo",
	dexId: [80],
}

export default card
