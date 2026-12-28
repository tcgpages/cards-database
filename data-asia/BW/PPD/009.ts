import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "アイアント" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "天敵の クイタランに 対して  みんなで 役割分担 しながら 反撃して 巣から 追い払う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ハードクランチ" },
			damage: "40+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604931,
				cardmarket: 568183,
			},
		},
	],
	rarity: "None",
	dexId: [632],
}

export default card
