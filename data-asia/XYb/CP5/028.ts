import { Card } from "../../../interfaces"
import Set from "../CP5"

const card: Card = {
	set: Set,
	name: { ja: "ゲノセクト" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 110,
	types: ["Metal"],

	description: { ja: "３億年前に いた ポケモン。 プラズマ団に 改造 され 背中に 砲台を つけられた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Metal", "Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "デストロイビーム" },
			damage: 90,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 560403,
				tcgplayer: 606030,
			},
		},
	],
	rarity: "None",
	dexId: [649],
}

export default card
