import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "アイアント" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "天敵の クイタランに 対して みんなで 役割分担 しながら 反撃して 巣から 追い払う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 20,
			cost: ["Metal", "Colorless"],
		},
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567941 },
		},
	],
	rarity: "None",
	dexId: [632],
}

export default card
