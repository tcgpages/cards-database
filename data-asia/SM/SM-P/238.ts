import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ゼクロムGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Lightning"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "アッパーバレット" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンGX・EX」なら、60ダメージ追加。このワザのダメージは弱点を計算しない。" },
		},
		{
			name: { ja: "らいじんげき" },
			damage: "80+",
			cost: ["Lightning", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×60ダメージ追加。" },
		},
		{
			name: { ja: "ランページボルトGX" },
			damage: 200,
			cost: ["Lightning", "Lightning", "Lightning", "Colorless"],
			effect: { ja: "このワザのダメージは、相手のバトルポケモンにかかっている効果を計算しない。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598315,
				cardmarket: 469774,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [644],
}

export default card
