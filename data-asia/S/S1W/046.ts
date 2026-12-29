import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ザシアンV" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふとうのつるぎ" },
			effect: {
				ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。自分の山札を上から3枚見て、その中から鋼エネルギーを好きなだけ選び、このポケモンにつける。残りのカードは手札に加える。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ブレイブキャリバー" },
			damage: 230,
			cost: ["Metal", "Metal", "Metal"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 568559 },
		},
	],
	regulationMark: "D",
	rarity: "Holo Rare V",
	dexId: [888],
}

export default card
