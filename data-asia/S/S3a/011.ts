import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ゲノセクト" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "３億年前に いた ポケモン。 プラズマ団に 改造 され 背中に 砲台を つけられた。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ちょくげきだん" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、50ダメージ。［ベンチは弱点・抵抗力を計算しない。］" },
		},
		{
			name: { ja: "テクノバスター" },
			damage: 120,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571938 },
		},
	],
	regulationMark: "D",
	rarity: "Rare",
	dexId: [649],
}

export default card
