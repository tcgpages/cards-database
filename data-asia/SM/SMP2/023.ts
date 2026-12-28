import { Card } from "../../../interfaces"
import Set from "../SMP2"

const card: Card = {
	set: Set,
	name: { ja: "メタモン" },
	illustrator: "MPC Film",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "どんなものにも 変身 できるが メタモンごとに 得意な ものと 苦手な ものが あるらしい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "どこでもコピー" },
			cost: ["Colorless"],
			effect: { ja: "相手の場のポケモンが持っているワザを1つ選び、このワザとして使う。選んだワザに必要なエネルギーがこのポケモンについていなければ、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 596462 },
		},
	],
	regulationMark: "C",
	rarity: "Uncommon",
	dexId: [132],
}

export default card
