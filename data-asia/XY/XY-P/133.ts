import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ガチゴラスEX" },
	illustrator: "Eske Yoshinob",
	category: "Pokemon",
	hp: 180,
	types: ["Dragon"],
	stage: "Basic",
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ぼうくんのキバ" },
			effect: { ja: "このポケモンが使うワザのダメージは、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ドラゴンインパクト" },
			damage: 190,
			cost: ["Fighting", "Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602038,
				cardmarket: 553384,
			},
		},
	],
	rarity: "Promo",
	dexId: [697],
}

export default card
