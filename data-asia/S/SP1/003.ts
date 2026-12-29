import { Card } from "../../../interfaces"
import Set from "../SP1"

const card: Card = {
	set: Set,
	name: { ja: "ザシアン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Metal"],

	description: { ja: "かつての 得物で 武装した。 キョダイマックスポケモンも 一刀の もとに 切り捨てる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "メタルブレード" },
			damage: 190,
			cost: ["Metal", "Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 524770 },
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [888],
}

export default card
