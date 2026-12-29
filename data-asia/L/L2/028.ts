import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "フワンテ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 50,
	types: ["Psychic"],

	description: { ja: "ふうせんと まちがえて フワンテを もっていた ちいさな こどもが きえてしまう ことが あると いう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちいさくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ひっぱる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモンを1匹選び、バトルポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669028,
				tcgplayer: 608822,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669028 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669028 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669028 },
		},
	],
	rarity: "Common",
	dexId: [425],
}

export default card
