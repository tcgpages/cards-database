import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ディアンシーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fairy"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ムーンフォース" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "ひかりのうず" },
			damage: "80+",
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601997,
				cardmarket: 553179,
			},
		},
	],
	rarity: "Promo",
	dexId: [719],
}

export default card
