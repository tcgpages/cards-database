import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "シンクロニシティー" },
			effect: { ja: "場に「フヨウのスタジアム」があるなら、このポケモンは、相手のポケモンexのワザによるダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "アンダードロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の下からカードを2枚引く。" },
		},
		{
			name: { ja: "だましうち" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、そのポケモンの弱点・抵抗力・すべての効果に関係なく、20ダメージ。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765710 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765710 },
		},
	],
	rarity: "Rare",
	dexId: [302],
}

export default card
