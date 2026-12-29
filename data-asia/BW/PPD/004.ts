import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ダストダス" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Psychic"],

	description: { ja: "ゴミを 吸いとっては 体内で  新しい 種類の 毒ガスや  毒の 液体を 生みだしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤブクロン" },

	attacks: [
		{
			name: { ja: "バイオスモッグ" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。コインを1回投げオモテなら、さらにそのポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "ヘドロばくだん" },
			damage: 70,
			cost: ["Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 568173 },
		},
	],
	rarity: "None",
	dexId: [569],
}

export default card
