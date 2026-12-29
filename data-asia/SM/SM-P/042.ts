import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ダダリン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "でかい 錨を ブンブン 振り回し ホエルオーさえ 一撃で ＫＯ。 緑の モズクが 本体だ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "はがねつかい" },
			effect: { ja: "このポケモンがいるかぎり、自分の鋼ポケモンが使うワザの、相手のバトルポケモンへのダメージは「+10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "アンカーショット" },
			damage: 70,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598119,
				cardmarket: 468579,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [781],
}

export default card
