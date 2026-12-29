import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "イエッサン" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "高い 知能を もつ ポケモン。 仲間同士で ツノを 寄せあい 情報 交換を する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リフレッシュタイム" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン全員のHPを、それぞれ「30」回復する。" },
		},
		{
			name: { ja: "サイケこうせん" },
			damage: 30,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481929,
				tcgplayer: 594954,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [876],
}

export default card
